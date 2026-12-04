
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { PDFParse } = require("pdf-parse");

const router = express.Router();

// ===============================
// MULTER STORAGE
// ===============================

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads/");

    },

    filename: function (req, file, cb) {

        cb(
            null,
            Date.now() + "-" + file.originalname
        );

    }

});


// ===============================
// FILE FILTER
// ===============================

const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        ".pdf",
        ".doc",
        ".docx"
    ];

    const extension =
        path.extname(file.originalname).toLowerCase();

    if (allowedTypes.includes(extension)) {

        cb(null, true);

    } else {

        cb(
            new Error(
                "Only PDF, DOC and DOCX files are allowed."
            )
        );

    }

};


// ===============================
// MULTER CONFIGURATION
// ===============================

const upload = multer({

    storage: storage,

    fileFilter: fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024
    }

});


// ===============================
// UPLOAD RESUME
// ===============================

router.post(
    "/upload",
    upload.single("resume"),

    (req, res) => {

        try {

            if (!req.file) {

                return res.status(400).json({
                    message: "Please upload a resume."
                });

            }

            res.status(200).json({

                message:
                    "Resume uploaded successfully.",

                file: {

                    filename:
                        req.file.filename,

                    originalname:
                        req.file.originalname,

                    path:
                        req.file.path

                }

            });

        }

        catch (error) {

            console.log(error);

            res.status(500).json({

                message:
                    "Resume upload failed."

            });

        }

    }
);


// ===============================
// SCAN RESUME
// ===============================

router.post(
    "/scan",
    async (req, res) => {

        try {

            const { filename } = req.body;

            if (!filename) {

                return res.status(400).json({

                    message:
                        "Resume filename is required."

                });

            }


            const filePath =
                path.join(
                    __dirname,
                    "..",
                    "uploads",
                    filename
                );


            if (!fs.existsSync(filePath)) {

                return res.status(404).json({

                    message:
                        "Resume file not found."

                });

            }


            const extension =
                path.extname(filename).toLowerCase();


            let resumeText = "";


            // ===============================
            // PDF
            // ===============================

if (extension === ".pdf") {

    const parser = new PDFParse({
        data: fs.readFileSync(filePath)
    });

    const result = await parser.getText();

    resumeText = result.text;

    await parser.destroy();

}

            // ===============================
            // DOCX
            // ===============================

            else if (extension === ".docx") {

                const mammoth =
                    require("mammoth");

                const result =
                    await mammoth.extractRawText({
                        path: filePath
                    });

                resumeText =
                    result.value;

            }


            // ===============================
            // DOC
            // ===============================

            else if (extension === ".doc") {

                return res.status(400).json({

                    message:
                        "Old .doc files are not supported for scanning. Please upload PDF or DOCX."

                });

            }


            // ===============================
            // RETURN TEXT
            // ===============================

// ===============================
// DETECT SKILLS
// ===============================

const skillsList = [
    "Java",
    "JavaScript",
    "Python",
    "C",
    "C++",
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "SQL",
    "Git",
    "GitHub",
    "MERN",
    "Django",
    "Flask",
    "Tailwind CSS",
    "Bootstrap",
    "TypeScript",
    "Next.js",
    "Angular",
    "Vue.js",
    "PHP",
    "REST API",
    "AWS",
    "Docker"
];

const lowerText = resumeText.toLowerCase();

const detectedSkills = skillsList.filter((skill) => {

    return lowerText.includes(
        skill.toLowerCase()
    );

});


// ===============================
// SEND RESULT
// ===============================

res.status(200).json({

    message: "Resume scanned successfully.",

    filename: filename,

    text: resumeText,

    skills: detectedSkills

});

        }

        catch (error) {

            console.log(
                "Resume Scan Error:",
                error
            );

            res.status(500).json({

                message:
                    "Unable to scan resume."

            });

        }

    }
);


module.exports = router;

