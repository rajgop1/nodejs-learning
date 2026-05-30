async function sendEmail(email, otp) {
    const data = {
        service_id: process.env.service_id,
        template_id: process.env.template_id,
        user_id: process.env.user_id,
        accessToken: process.env.accessToken,
        template_params: {
            'message': `OTP is ${otp}`,
            'email': email
        }
    };

    console.log("data", data)
    try {
        const res = await fetch(process.env.EMAILJS_URI, {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
                "Content-Type": "application/json"
            }
        })
        const result = await res.text()
        console.log("result", result)
        return result

    }
    catch (err) {
        console.log("err", err)
        return err
    }

}

module.exports = sendEmail