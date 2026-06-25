const express = require("express");
const router = express.Router();

const notices = require("../data/notices");

// Everyone can view notices
router.get("/", (req, res) => {
    console.log("Length:", notices.length);
    console.log(notices);
    res.json(notices);
});

// Only Admin and HOD can add notices
router.post("/", (req, res) => {

  const role = req.query.role;

  if (role !== "admin" && role !== "hod") {
    return res.status(403).json({
      message: "Access Denied. Only Admin or HOD can create notices."
    });
  }

  const newNotice = {
    id: notices.length + 1,
    ...req.body
  };

  notices.push(newNotice);

  res.status(201).json({
    message: "Notice Added Successfully",
    notice: newNotice
  });

});

module.exports = router;