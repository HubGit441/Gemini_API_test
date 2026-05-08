const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const genAI = new GoogleGenerativeAI("AIzaSyAG2qTb5aU8DjfaD1XCZ_gOmlh61ZVC_p8");

app.post("/gemini", async (req, res) => {
  try {
    const { text, image, mimeType } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview"
    });

    let result;

    if (image) {
      // 👇 画像あり
      result = await model.generateContent({
        contents: [{
          parts: [
            { text: text || "この画像を説明口調はなしで要約して答えて" },
            {
              inlineData: {
                mimeType: mimeType || "image/png",
                data: image
              }
            }
          ]
        }]
      });

    } else {
      // 👇 テキストのみ（今まで通り）
      result = await model.generateContent(text);
    }

    const response = await result.response;
    const output = response.text();

    res.json({ text: output });

  } catch (error) {
    console.error("エラー詳細:", error);

    res.status(500).json({
      error: error.message || "messageなし"
    });
  }
});

app.listen(3000, () => {
  console.log("http://localhost:3000 で起動中");
});