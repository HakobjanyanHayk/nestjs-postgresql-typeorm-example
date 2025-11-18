export const LoginRegisterSellerRuTemplate = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Верификация OTP</title>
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
        <h2>Верификация OTP</h2>
        <p>Используйте этот OTP-код для входа, регистрации или подтверждения номера телефона в <strong>GoShuka</strong>.</p>
        <div class="otp">{{OTP_CODE}}</div>
        <p>Этот код действителен в течение <strong>20 минут</strong>. Никому не передавайте его.</p>
        <p class="footer">Если вы не запрашивали этот код, просто проигнорируйте это письмо.</p>
    </div>
</body>
</html>
`;
