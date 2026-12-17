import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/User.js";
import bcrypt from "bcrypt";
dotenv.config();
import { AccessToken, RefreshToken } from "../GenerateTokens/Tokens.js";

const GenerateAccessToken = async (req, res) => {
  try {
    const refreshtoken = req?.cookies?.refreshToken;
    const accesstoken = req?.cookies?.accessToken;
    console.log(
      "refresh token in backend before ",
      refreshtoken,
      "    and acceessToken ",
      accesstoken,
    );

    if (!refreshtoken) {
      return res
        .status(401)
        .json({ message: "Refresh token not found , please login again" });
    }
    const decoded = jwt.verify(
      refreshtoken,
      process.env.RefreshToken_Secret_Key,
    );
    const userId = decoded.userId;

    const user = await User.findById({ _id: userId });
    if (!user) {
      return res.status(401).json({
        message: "User not found, please login again",
      });
    }
    let isValidToken = false;
    const tokenData = [];
    for (const token of user?.RefreshToken) {
      const isMatched = await bcrypt.compare(refreshtoken, token.token);
      if (!isMatched) {
        tokenData.push(token);
      } else {
        isValidToken = true;
      }
    }

    if (!isValidToken) {
      return res
        .status(401)
        .json({ message: "Invalid refresh token, please login again" });
    }
    const newAccessToken = AccessToken(userId);
    const newRefreshToken = RefreshToken(userId);
    const hashedRefreshToken = await bcrypt.hash(newRefreshToken, 10);
    // user.RefreshToken = tokenData;
    tokenData.push({
      token: hashedRefreshToken,
    });
    // user.RefreshToken.push({ token: hashedRefreshToken });
    await User.updateOne(
      {
        _id: userId,
      },
      {
        $set: {
          RefreshToken: tokenData,
        },
      },
    );

    res.cookie("accessToken", newAccessToken, {
      sameSite: "None",
      secure: true,
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", newRefreshToken, {
      sameSite: "None",
      secure: true,
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    await user.save();

    console.log(
      "refresh token in backend after",
      newRefreshToken,
      "    and acceessToken ",
      newAccessToken,
    );
    return res.json({ message: "accesstoken generated" });
  } catch (error) {
    console.log("Error in GenerateAccessToken:", error);
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        message: "Refresh token is invalid or expired, please login again",
      });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
export default GenerateAccessToken;
