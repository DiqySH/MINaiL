import ai from "../api/ai.js";
import askMINaiL from "./askMINaiL.js";
import messages from "./messages.js";

const MINaiLResponse = async (text) => {
  messages.push({ role: "user", content: text });
  try {
    const res = await ai();
    messages.push({
      role: "assistant",
      content: res,
    });
  } catch (error) {
    console.log(error);
  } finally {
    console.log("MINaiL:", messages[messages.length - 1].content);
  }
  askMINaiL();
};

export default MINaiLResponse;
