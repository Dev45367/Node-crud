const express = require("express");
const nodemailer = require("nodemailer");

const app = express();

app.use(express.json());

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "kumawatanil2047@gmail.com",
        pass: "khfyugkqvcsjxiaz",
    },
});

app.post("/send-mails", async (req, res) => {
    console.log("Request Body:", JSON.stringify(req.body, null, 2));
    try {
        const { emails } = req.body;

        if (!emails || !Array.isArray(emails)) {
            return res.status(400).json({
                success: false,
                message: "emails array is required",
            });
        }

        const results = [];
        for (const recipient of emails) {
            try {
                await transporter.sendMail({
                    from: "kumawatanil2047@gmail.com",
                    to: recipient.email,
                    subject: "React Native Developer & 30 June last working day",

                    html: `
                        <div style = "font-family: Arial, Helvetica, sans-serif; font-size: 14px; color: #333; line-height: 1.7; max-width: 700px;">

                        
                                     Dear ${"Hiring Manager"},
                  

                        <p>
                            I hope you are doing well.
                        </p>

                        <p>
                            My name is <strong>Anil Kumawat</strong>, and I am a
                            <strong>React Native Developer with 4+ years of experience</strong>
                            in building, maintaining, and optimizing cross-platform mobile
                            applications for Android and iOS platforms.
                        </p>

                        <p>
                            My technical expertise includes
                            <strong>
                            React Native, TypeScript, JavaScript, Redux Toolkit,
                            GraphQL, REST APIs, Firebase, Expo, and Mobile Application Optimization.
                            </strong>
                        </p>

                        <p>
                            I am currently exploring new opportunities and would like to express
                            my interest in any suitable React Native Developer positions within your organization.
                        </p>

                        <div style="
                            background-color:#f5f9ff;
                            border-left:4px solid #0A66C2;
                            padding:12px 15px;
                            margin:15px 0;
                            border-radius:4px;
                        ">
                            <p style="margin:5px 0;">
                               <strong>Notice Period Status:</strong>
                                Currently serving notice period
                            </p>

                            <p style="margin:5px 0;">
                                 <strong>Last Working Day:</strong>
                                <span style="color:#d32f2f; font-weight:bold;">
                                31 June 2026 
                                </span>
                            </p>

                            <p style="margin:5px 0;">
                                <strong>Current CTC:</strong>
                                <span style="color:#2e7d32; font-size:15px; font-weight:bold;">
                                ₹4.8 LPA
                                </span>
                            </p>

                            <p style="margin:5px 0;">
                                 <strong>Expected CTC:</strong>
                                <span style="color:#1565C0; font-size:15px; font-weight:bold;">
                                10 LPA (negotiable)
                                </span>
                            </p>
                        </div>

                        <p>
                            Please find my resume attached for your review. I would welcome the opportunity
                            to discuss how my skills, experience, and problem-solving abilities can contribute
                            to your team and upcoming projects.
                        </p>

                        <p>
                            Thank you for your time and consideration. I look forward to hearing from you.
                        </p>

                        <br/>

                        <p>
                            <strong>Best Regards,</strong><br/><br/>

                            <strong>Anil Kumawat</strong><br/>
                            React Native Developer<br/>
                            📱 +91 9660832514<br/>
                            📧 kumawatanil2047@gmail.com<br/>
                            🔗
                            <a
                            href="https://www.linkedin.com/in/anil-kumawat-341096228"
                            target="_blank"
                            style="color:#0A66C2;text-decoration:none;font-weight:bold;"
                            >
                            LinkedIn Profile
                            </a>
                        </p>

                        </div >
          `,

                    attachments: [
                        {
                            filename: "Anil_Kumawat_Resume.pdf",
                            path: "./Anil_Kumawat_Resume.pdf",
                        },
                    ],
                });
                results.push({
                    email: recipient.email,
                    status: "SUCCESS",
                });
                console.log(`✓ Sent to ${recipient.name} (${recipient.email})`);
            } catch (error) {
                results.push({
                    email: recipient.email,
                    status: "FAILED",
                });
                console.log(`✗ Failed ${recipient.email}`);
            }

        }

        return res.json({
            success: true,
            total: emails.length,
            results,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});