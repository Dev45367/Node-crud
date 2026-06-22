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
                    subject: "React Native Freelancer | 4.4+ Years Experience | Immediate Availability",

                    html: `
                    
                               <div style = "font-family: Arial, Helvetica, sans-serif; font-size: 14px; color: #333; line-height: 1.7; max-width: 700px;">
                                                Dear Hiring Manager,
                            <p>
                                I came across your requirement for a <strong>React Native Freelancer</strong> and would like to express my interest in the opportunity.
                            </p>

                            <p>
                                I am <strong>Anil Kumawat</strong>, a <strong>React Native Developer with 4.4+ years of experience</strong> in building and maintaining cross-platform mobile applications for Android and iOS.
                            </p>

                            <p>
                                My experience includes:
                            </p>

                            <ul>
                                <li>React Native</li>
                                <li>TypeScript & JavaScript</li>
                                <li>Redux Toolkit</li>
                                <li>GraphQL & REST APIs</li>
                                <li>Firebase</li>
                                <li>Expo</li>
                                <li>Performance Optimization</li>
                                <li>App Store & Play Store Deployments</li>
                            </ul>

                            <div style="
                                background-color:#f5f9ff;
                                border-left:4px solid #0A66C2;
                                padding:12px 15px;
                                margin:15px 0;
                                border-radius:4px;
                            ">
                                <p style="margin:5px 0;">
                                    👨‍💻 <strong>Experience:</strong> 4.4+ Years
                                </p>

                                <p style="margin:5px 0;">
                                    ⏱️ <strong>Availability:</strong> Immediate / Earliest Possible
                                </p>

                                <p style="margin:5px 0;">
                                    💰 <strong>Expected Hourly Rate:</strong> $10 - $15 USD/hour
                                </p>
                            </div>

                            <p>
                                I have attached my resume for your review. I would be happy to discuss the project requirements and how I can contribute to your team.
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