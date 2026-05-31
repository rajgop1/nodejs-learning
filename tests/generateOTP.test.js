const jwt = require("jsonwebtoken")
const generateOTP = require("../utils/generateOTP")
const { test, expect, describe } = require("@jest/globals");

test("creates OTP", ()=>{
    const token = generateOTP()   
    expect(token).toBeDefined()
})

test("creates OTP of length 8", ()=>{
    const token = generateOTP(8)   
    expect(token.length).toBe(8)
})