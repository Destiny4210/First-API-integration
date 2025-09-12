const express = require("express");
const dotenv = require("dotenv").config()

const app = express();

app.use(express.json());

app.set("json spaces", 2);

const port = process.env.PORT || 8000

app.listen(port, () => {
  console.log(`Server is runningggg on port ${port}`);
});

// // LOGIN API 

// app.get("/login/:email/:password", (req, res) => {
//     const { email, password } = req.params;
//   res.json({
//     message: "Login is successful",
//     email,
//     password
//   });
// });

// // REGISTRATION API 

// app.get("/register/:firstname/:lastname/:email/:password/:confirmpassword", (req, res) => {
//     const { firstname, lastname, email, password, confirmpassword } = req.params;
//   res.json({
//     message: "Registration is successful",
//     firstname,
//     lastname,
//     email,
//     password,
//     confirmpassword
//   });
// });

// // FORGOTTEN PASSWORD API
// app.get("/forgetpassword/:email", (req, res) => {
//     const { email } = req.params;
//   res.json({
//     message: "Password Reset Email has been sent to the email above",
//     email
//   });
// });

app.post("/login", (req, res) => {
    const { email, password } = req.body;
  console.log({ email, password });
    res.json({
    message: "Login Is Successful",
  });
});

app.post("/register", (req, res) => {
    const { firstname, lastname, email, password, confirmpassword} = req.body;
  console.log({ firstname, lastname, email, password, confirmpassword });
    res.json({
    message: "Hello User You Have Successfully being registered",
  });
});

app.post("/forgotpassword", (req, res) => {
    const { email} = req.body;
  console.log({ email });
    res.json({
    message: "Hello User Your Password Reset Link has been sent to the email provided",
  });
});

app.patch("/resetpassword", (req, res) => {
  const { email, newpassword, confirmpassword } = req.body;

  console.log({ email, newpassword, confirmpassword });

  res.json({
    message: "Hello User Your Password Has Been Successfully Reset",
  });
});
