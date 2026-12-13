
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Signup Page</title>
    <link rel="stylesheet" href="login.css">
    <style>

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #667eea, #764ba2);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.container {
    width: 100%;
    max-width: 400px;
    padding: 20px;
}

.signup-form {
    background: white;
    padding: 35px;
    border-radius: 12px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
}

.signup-form h2 {
    text-align: center;
    margin-bottom: 10px;
    color: #333;
}

.signup-form p {
    text-align: center;
    color: #777;
    margin-bottom: 25px;
}

.input-group {
    margin-bottom: 18px;
}

.input-group label {
    display: block;
    margin-bottom: 7px;
    font-weight: bold;
    color: #333;
}

.input-group input {
    width: 100%;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
    outline: none;
    font-size: 15px;
}

.input-group input:focus {
    border-color: #667eea;
}

button {
    width: 100%;
    padding: 13px;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
}

button:hover {
    background: #764ba2;
}

.login-link {
    text-align: center;
    margin-top: 20px;
    font-size: 14px;
}

.login-link a {
    color: #667eea;
    text-decoration: none;
    font-weight: bold;
}

    </style>
</head>
<body>

    <div class="container">

        <form class="signup-form">

            <h2>login Account</h2>
            <p>login to get started!</p>

            <div class="input-group">
                <label>username</label>
                <input type="text" id=" username" placeholder="Enter username" required>
            </div>

            <div class="input-group">
                <label>Email</label>
                <input type="email" id="email" placeholder="Enter email" required>
            </div>


            <div class="input-group">
                <label>Password</label>
                <input type="password" placeholder="Enter password" required>
            </div>

            <div id="forgot">forgot password</div>
            <div class="empty"></div>

            <button type="submit" >Sign Up</button>

        </form>

    </div>
    
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
<script>
  const forgot = document.getElementById("forgot");
  forgot.addEventListener("click", async function (e){
    e.preventDefault();
    const email = document.getElementById("email").value;
    
    try {
        const response = await axios.post("/login/forgot", { email:email })

        console.log("Vanilla JS data:", response);

        
       

    } catch (error) {
        console.log("Backend Error:", error.response?.data);
        console.log("Status:", error.response?.status);
    }
  })
</script>
</body>
</html>
