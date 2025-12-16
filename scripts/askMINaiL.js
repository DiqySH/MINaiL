import MINaiLResponse from "./MINaiLResponse.js";
import rl from "./readline.js";

const askMINaiL = () => {
  rl.question("You: ", (text) => {
    MINaiLResponse(text);
  });
};

export default askMINaiL;
