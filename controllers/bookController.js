const Books = require('../models/bookModel');
const Users=require('../models/userModel')
const stripe = require('stripe')(process.env.skStripe);

//  ADD BOOK
exports.addBook = async (req, res) => { 
  console.log("Inside Add Book"); 
  console.log(req.files);

  const {title,author,noOfPages,imageUrl,price,discountPrice,abstract,publisher,language,isbn,category} = req.body;

  const userMail = req.payload;

  const uploadImage = req.files.map(item => item.filename);

  console.log(
    title, author, noOfPages,imageUrl, price, discountPrice,
    abstract, publisher, language, isbn, category,
    uploadImage, userMail
  );

  try {
    const existingBook = await Books.findOne({ title, userMail });

    if (existingBook) {
      return res.status(401).json("You have already added the book");
    }

    const newBook = new Books({title,author,noOfPages,imageUrl,price,discountPrice,abstract,publisher,language,isbn,category,uploadImage,userMail
    });

    await newBook.save();
    res.status(200).json({ message: "Book Added", newBook });

  } catch (err) {
    console.log("Error:", err);
    res.status(500).json(err);
  }
};



//  GET 
exports.getAllBooks = async (req, res)=>{
  console.log(req.query);//(search:book)

  const SearchKey=req.query.search
  console.log("inside all books");
  
  
  try {
    const query={
      title:{
        $regex:SearchKey,//fpr pattern matching
        $options:"i"
      }
    }
    const books = await Books.find(query);   
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json(err);
  }
}
  //get home books 
  exports.getHomeBooks=async(req,res)=>{
    try{
        const homeBooks=await Books.find().sort({_id:-1}).limit(4)
        res.status(200).json(homeBooks)

    }
    catch(err){
        res.status(500).json("Err"+err)
    }
}
  //viewbooks
 exports.viewABooks=async(req,res)=>{
  console.log("inside the viewbook");
  
  const {id}=req.params
  console.log(id);
  
    try{
        const Book=await Books.findOne({_id:id})
        res.status(200).json(Book)

    }
    catch(err){
        res.status(500).json("Err"+err)
    }
}

//get all book - admin side

exports.getAllAdminBooks = async (req, res)=>{
 
  console.log("inside all books-adminside");
  
  try {
    const adminbooks = await Books.find();   
    res.status(200).json(adminbooks);
  } catch (err) {
    res.status(500).json(err);
  }
}


//get all useer - admin side

exports.getAllAdminUsers = async (req, res)=>{
 
  console.log("inside all users-adminside");
  
  try {
    const adminusers = await Users.find({"role":"BookStoreUser"});   
    res.status(200).json(adminusers);
  } catch (err) {
    res.status(500).json(err);
  }
}



exports.makePayment = async (req, res) => {
  const { bookDetails } = req.body
  const email = req.payload
  // console.log(req.body, email);
  // console.log(bookDetails);

  try {
    console.log("inside try");

    const existingBook = await Books.findByIdAndUpdate(bookDetails._id, {
      title: bookDetails.title,
      author: bookDetails.author,
      noOfPages: bookDetails.noOfPages,
      imageUrl: bookDetails.imageUrl,
      price: bookDetails.price,
      discountPrice: bookDetails.discountPrice,
      abstract: bookDetails.abstract,
      publisher: bookDetails.publisher,
      language: bookDetails.language,
      isbn: bookDetails.isbn,
      category: bookDetails.category,
      uploadImage: bookDetails.uploadImage,
      status: "Sold",
      userMail: bookDetails.userMail,
      bought: email
    }, { new: true })
    console.log(existingBook);
    //create stripe checkout session

    const line_items = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: bookDetails.title,
            description: `${bookDetails.author} | ${bookDetails.publisher}`,
            images: [bookDetails.imageUrl],
           metadata: {
  title: String(bookDetails.title),
  author: String(bookDetails.author),
  noOfPages: String(bookDetails.noOfPages),
  imageUrl: String(bookDetails.imageUrl),
  price: String(bookDetails.price),
  discountPrice: String(bookDetails.discountPrice),
  abstract: String(bookDetails.abstract),
  publisher: String(bookDetails.publisher),
  language: String(bookDetails.language),
  isbn: String(bookDetails.isbn),
  category: String(bookDetails.category),
  uploadImage: String(bookDetails.uploadImage),
  status: "Sold",
  userMail: String(bookDetails.userMail),
  bought: String(email)
}
,
          },
          unit_amount: Math.round(Number(bookDetails.discountPrice) * 100),
        },
        quantity: 1,
      },
    ];

    const session = await stripe.checkout.sessions.create({
      //purchased using card
      payment_method_types: ["card"],

      success_url: 'https://genuine-sunflower-f94771.netlify.app/payment-success',
cancel_url: 'https://genuine-sunflower-f94771.netlify.app/payment-error',

      
      //details of purchased product
      line_items,
      mode: 'payment',
    });
    console.log(session);

res.status(200).json({ url: session.url });

    // res.status(200).json({sessionID:session.id})

  }
  catch (err) {
    res.status(500).json("Err" + err)
  }
}