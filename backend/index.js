const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/runpy", (req, res) => {
  const { code } = req.body;

  const fileName = `temp-${Date.now()}.py`;
  const filePath = path.join(__dirname, "temp", fileName);

  fs.writeFileSync(filePath, code);

  const pythonProcess = spawn("python", [filePath]);

  let output = "";
  let error = "";

  const timeout = setTimeout(() => {
    pythonProcess.kill();

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return res.status(408).json({
      success: false,
      error: "Execution timed out after 2 seconds",
    });
  }, 2000);

  pythonProcess.stdout.on("data", (data) => {
    output += data.toString();
  });

  pythonProcess.stderr.on("data", (data) => {
    error += data.toString();
  });

  pythonProcess.on("close", () => {
    clearTimeout(timeout);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    if (error) {
      return res.json({
        success: false,
        error,
      });
    }

    return res.json({
      success: true,
      output,
    });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});