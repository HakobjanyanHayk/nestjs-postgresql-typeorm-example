export const LoginRegisterSellerEnTemplate = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OTP Verification</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 400px;
            background: #ffffff;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            text-align: center;
        }
        .logo {
            width: 100px;
            margin-bottom: 20px;
        }
        .otp {
            font-size: 24px;
            font-weight: bold;
            color: #2d8659;
            padding: 10px 20px;
            background: #e6f7eb;
            display: inline-block;
            border-radius: 5px;
            letter-spacing: 4px;
        }
        .footer {
            margin-top: 20px;
            font-size: 12px;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="container">
        <img src="https://admin.goshuka.am/favicon-96x96.png" alt="App Logo" class="logo">
        <h2>OTP Verification</h2>
        <p>Use the following OTP to log in to your <strong>GoShuka</strong> account.</p>
        <div class="otp">{{OTP_CODE}}</div>
        <p>This code is valid for <strong>20 minutes</strong>. Do not share it with anyone.</p>
        <p class="footer">If you did not request this, please ignore this email.</p>
    </div>
</body>
</html>
`;
