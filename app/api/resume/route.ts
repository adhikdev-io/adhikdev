import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Read the HTML resume content
    const resumeHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Adhik Dev - Resume</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background: white;
            padding: 40px 20px;
        }

        .container {
            max-width: 900px;
            margin: 0 auto;
            background: white;
            padding: 40px;
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 3px solid #3b82f6;
            padding-bottom: 20px;
        }

        .name {
            font-size: 32px;
            font-weight: bold;
            color: #1f2937;
            margin-bottom: 5px;
        }

        .headline {
            font-size: 18px;
            color: #3b82f6;
            font-weight: 600;
            margin-bottom: 10px;
        }

        .contact-info {
            display: flex;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
            font-size: 14px;
            color: #555;
        }

        .contact-info a {
            color: #3b82f6;
            text-decoration: none;
        }

        section {
            margin-bottom: 25px;
        }

        .section-title {
            font-size: 16px;
            font-weight: bold;
            color: #1f2937;
            background: #f3f4f6;
            padding: 10px 15px;
            margin-bottom: 15px;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-left: 4px solid #3b82f6;
        }

        .subsection {
            margin-bottom: 15px;
        }

        .job-title {
            font-weight: bold;
            color: #1f2937;
            font-size: 15px;
        }

        .company {
            color: #3b82f6;
            font-weight: 600;
        }

        .period {
            color: #666;
            font-size: 14px;
        }

        .bullet-list {
            list-style: none;
            padding-left: 20px;
            margin-top: 8px;
        }

        .bullet-list li {
            margin-bottom: 8px;
            color: #555;
            position: relative;
            padding-left: 15px;
        }

        .bullet-list li:before {
            content: "✓";
            position: absolute;
            left: 0;
            color: #3b82f6;
            font-weight: bold;
        }

        .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .skill-category {
            background: #f9fafb;
            padding: 12px;
            border-radius: 5px;
            border-left: 3px solid #3b82f6;
        }

        .skill-category h4 {
            color: #1f2937;
            margin-bottom: 8px;
            font-size: 14px;
            font-weight: 600;
        }

        .skill-category p {
            color: #555;
            font-size: 13px;
            line-height: 1.5;
        }

        .project {
            background: #f9fafb;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 12px;
            border-left: 3px solid #3b82f6;
        }

        .project-title {
            font-weight: bold;
            color: #1f2937;
            margin-bottom: 5px;
        }

        .project-desc {
            color: #555;
            font-size: 14px;
            margin-bottom: 8px;
        }

        .tech-stack {
            color: #3b82f6;
            font-size: 13px;
            font-weight: 600;
        }

        .service-list {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .service-item {
            background: #f9fafb;
            padding: 12px;
            border-radius: 5px;
            border-top: 2px solid #3b82f6;
        }

        .service-item h4 {
            color: #1f2937;
            font-size: 14px;
            margin-bottom: 8px;
            font-weight: 600;
        }

        .service-item ul {
            list-style: none;
            padding-left: 0;
            font-size: 13px;
            color: #555;
        }

        .service-item li {
            padding: 3px 0;
            padding-left: 15px;
            position: relative;
        }

        .service-item li:before {
            content: "•";
            position: absolute;
            left: 5px;
            color: #3b82f6;
        }

        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            font-size: 12px;
            color: #888;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="name">ADHIK DEV</div>
            <div class="headline">Freelancer & Web Developer | AI-Powered Solutions</div>
            <div class="contact-info">
                <span>adhikdev.io@gmail.com</span>
                <span>+91 8138816146</span>
                <span>Ernakulam, Kerala, India</span>
            </div>
        </div>

        <section>
            <div class="section-title">Professional Summary</div>
            <p style="color: #555;">Self-taught freelancer specializing in web development, graphic design, and AI-powered solutions. Balancing studies with freelancing, I help small businesses establish their online presence and solve tech problems with practical, creative solutions.</p>
        </section>

        <section>
            <div class="section-title">Technical Skills</div>
            <div class="skills-grid">
                <div class="skill-category">
                    <h4>Programming Languages</h4>
                    <p>JavaScript • Python • HTML5</p>
                </div>
                <div class="skill-category">
                    <h4>Frontend Development</h4>
                    <p>React.js • Next.js • Tailwind CSS • HTML/CSS • JSON</p>
                </div>
                <div class="skill-category">
                    <h4>Backend Development</h4>
                    <p>Node.js • Express.js • MongoDB</p>
                </div>
                <div class="skill-category">
                    <h4>Tools & Technologies</h4>
                    <p>Git • GitHub • Figma • AI Tools • Email Marketing • Video Editing</p>
                </div>
            </div>
        </section>

        <section>
            <div class="section-title">Professional Experience</div>

            <div class="subsection">
                <div class="job-title">Freelance Web Developer</div>
                <div style="display: flex; justify-content: space-between;">
                    <span class="company">Self-Employed</span>
                    <span class="period">2024 - Present</span>
                </div>
                <ul class="bullet-list">
                    <li>Build responsive websites for small businesses and e-commerce platforms</li>
                    <li>Develop online ordering systems with real-time tracking</li>
                    <li>Create slot booking and appointment management systems</li>
                    <li>Design business information portals with SEO optimization</li>
                </ul>
            </div>

            <div class="subsection">
                <div class="job-title">Freelance Designer & Content Creator</div>
                <div style="display: flex; justify-content: space-between;">
                    <span class="company">Self-Employed</span>
                    <span class="period">2024 - Present</span>
                </div>
                <ul class="bullet-list">
                    <li>Create professional email marketing templates</li>
                    <li>Provide video editing and content creation services</li>
                    <li>Design graphic assets and brand identity materials</li>
                </ul>
            </div>
        </section>

        <section>
            <div class="section-title">Featured Projects</div>

            <div class="project">
                <div class="project-title">E-Commerce Platform with Online Ordering</div>
                <div class="project-desc">Built fully responsive e-commerce website with product catalog, ordering system, payment integration, and admin dashboard.</div>
                <div class="tech-stack">Tech: React, Tailwind CSS, Express.js, MongoDB</div>
            </div>

            <div class="project">
                <div class="project-title">Slot Booking & Appointment System</div>
                <div class="project-desc">Developed real-time slot management with calendar integration, automated notifications, and admin panel.</div>
                <div class="tech-stack">Tech: React, Node.js, MongoDB, Tailwind CSS</div>
            </div>

            <div class="project">
                <div class="project-title">Business Information Portal</div>
                <div class="project-desc">Professional landing pages with service showcase, team profiles, contact forms, and SEO optimization.</div>
                <div class="tech-stack">Tech: React, HTML5, CSS, Tailwind CSS</div>
            </div>
        </section>

        <section>
            <div class="section-title">Services Offered</div>
            <div class="service-list">
                <div class="service-item">
                    <h4>Web Development</h4>
                    <ul>
                        <li>Custom website design</li>
                        <li>E-commerce platforms</li>
                        <li>Responsive design</li>
                        <li>SEO optimization</li>
                    </ul>
                </div>
                <div class="service-item">
                    <h4>Graphic Design</h4>
                    <ul>
                        <li>Logo & brand identity</li>
                        <li>Social media graphics</li>
                        <li>Print design</li>
                        <li>UI/UX design</li>
                    </ul>
                </div>
                <div class="service-item">
                    <h4>Email Marketing</h4>
                    <ul>
                        <li>Email templates</li>
                        <li>Marketing automation</li>
                        <li>Campaign optimization</li>
                    </ul>
                </div>
                <div class="service-item">
                    <h4>Video Editing</h4>
                    <ul>
                        <li>Professional editing</li>
                        <li>Social media content</li>
                        <li>Motion graphics</li>
                        <li>Color grading</li>
                    </ul>
                </div>
            </div>
        </section>

        <section>
            <div class="section-title">Education</div>
            <div class="subsection">
                <div class="job-title">Higher Secondary Education</div>
                <div style="display: flex; justify-content: space-between;">
                    <span class="company">Kerala Board</span>
                    <span class="period">Completed</span>
                </div>
                <p style="color: #555; margin-top: 5px;">Currently pursuing further studies while actively freelancing</p>
            </div>
        </section>

        <div class="footer">
            <p>Last Updated: August 2026 | Available for freelance projects</p>
            <p>Portfolio: adhikdev.vercel.app | Email: adhikdev.io@gmail.com</p>
        </div>
    </div>
</body>
</html>
    `;

    // Return as downloadable PDF-like response (browser will handle printing to PDF)
    return new Response(resumeHTML, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Disposition": 'attachment; filename="Adhik-Dev-Resume.pdf"',
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate resume" },
      { status: 500 }
    );
  }
}
