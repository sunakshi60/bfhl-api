const express = require("express");
const router = express.Router();

const fib = require("../utils/fibonacci");
const prime = require("../utils/prime");
const lcm = require("../utils/lcm");
const hcf = require("../utils/hcf");
const ai = require("../services/aiService");

router.post("/", async (req, res) => {
    try {
        const keys = Object.keys(req.body);

        if (keys.length !== 1) {
            return res.status(400).json({ is_success: false });
        }

        const key = keys[0];
        const value = req.body[key];

        let data;

        switch (key) {

            case "fibonacci":
                if (typeof value !== "number" || value <= 0)
                    return res.status(400).json({ is_success: false });
                data = fib(value);
                break;

            case "prime":
            case "lcm":
            case "hcf":
                if (!Array.isArray(value) || value.length === 0)
                    return res.status(400).json({ is_success: false });
                data = key === "prime" ? prime(value)
                    : key === "lcm" ? lcm(value)
                        : hcf(value);
                break;

            case "AI":
                if (typeof value !== "string")
                    return res.status(400).json({ is_success: false });
                data = await ai(value);
                break;

            default:
                return res.status(400).json({ is_success: false });
        }

        res.status(200).json({
            is_success: true,
            official_email: "your@chitkara.edu.in",
            data
        });

    } catch {
        res.status(500).json({ is_success: false });
    }
});

module.exports = router;