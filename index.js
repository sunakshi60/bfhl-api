const express = require("express");
const bfhlRoute = require("./routes/bfhl");

const app = express();
app.use(express.json());

app.use("/bfhl", bfhlRoute);

app.get("/health", (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: "sunakshi1523.be23@chitkarauniversity.edu.in"
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});