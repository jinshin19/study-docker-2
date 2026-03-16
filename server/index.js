import express from "express";
import cors from "cors";

const PORT = 3000;
const usersApi = "https://jsonplaceholder.typicode.com/users";

const GetUsers = async () => {
  const result = await fetch(usersApi);
  if (result.status !== 200) {
    return [];
  }
  return result.json();
};

const ReturnService = (
  response,
  status = 400,
  success = false,
  message,
  data = [],
) => {
  return response.status(status).send({
    success,
    message,
    data,
  });
};

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
  }),
);
app.use(express.json());

app.listen(PORT, console.log(`Server is running at port ${PORT}`));

app.get("/users", async (_, response) => {
  try {
    const users = await GetUsers();
    return ReturnService(response, 200, true, "Fetch successfully", users);
  } catch (error) {
    console.log("error", error);
    return ReturnService(response, 500, false, "Internal server error", error);
  }
});
