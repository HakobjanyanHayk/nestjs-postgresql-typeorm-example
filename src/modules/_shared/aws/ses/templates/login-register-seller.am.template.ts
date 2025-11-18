export const LoginRegisterSellerAmTemplate = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OTP Վավերացում</title>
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
        <h2>OTP Վավերացում</h2>
        <p>Օգտագործեք հետևյալ OTP-ն՝ մուտք գործելու, գրանցվելու կամ հեռախոսահամարը հաստատելու համար <strong>GoShuka</strong>։</p>
        <div class="otp">{{OTP_CODE}}</div>
        <p>Այս կոդը վավեր է <strong>20 րոպե</strong>: Խնդրում ենք չհայտնել այն ուրիշներին։</p>
        <p class="footer">Եթե դուք չեք կատարել այս հարցումը, պարզապես անտեսեք այս նամակը։</p>
    </div>
</body>
</html>
`;
