// mail.js
// Works with EmailJS client-side integration
emailjs.init("m5pyxagiBHmDhthRy"); // Your public key

export async function sendAcceptMail({ name, email, regno, latitude, longitude, status, time, portal_link }) {
    try {
        await emailjs.send(
            "service_5ivvz5g",
            "template_7ka56qj",
            { name, email, reg_no: regno, latitude, longitude, status, date: time, portal_link: portal_link || "https://ai-powered-solar-rooftop-ve-998.created.app" }
        );
        console.log(`📧 Accept email sent to ${email}`);
        return true;
    } catch (err) {
        console.error("❌ Accept mail failed:", err);
        alert(`Accept mail failed for ${email}`);
        return false;
    }
}

export async function sendRejectMail({ name, email, regno, latitude, longitude, status, time, portal_link }) {
    try {
        await emailjs.send(
            "service_5ivvz5g",
            "template_3qi59pq",
            { name, email, reg_no: regno, latitude, longitude, status, date: time, portal_link: portal_link || "https://ai-powered-solar-rooftop-ve-998.created.app" }
        );
        console.log(`📧 Reject email sent to ${email}`);
        return true;
    } catch (err) {
        console.error("❌ Reject mail failed:", err);
        alert(`Reject mail failed for ${email}`);
        return false;
    }
}
