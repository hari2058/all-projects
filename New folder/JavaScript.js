

// const moment = require("moment");

// const now = moment(new Date()). format("llll");

// console.log("cirrent date & time", now);

// import {Sum} from "./sum.js";

// console.log( Sum(2, 9));
const fs = require("fs");

// fs.writeFileSync("NewFile.txt", "This is a new file");

const textData = fs.readFileSync("NewFile.txt", {
    encoding: "utf-8",
});

console.log(textData);