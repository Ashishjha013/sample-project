app.post("/users", async (req, res) => {
  const { name, email, password } = req.body;

  const query = `
    INSERT INTO users (name, email, password)
    VALUES ('${name}', '${email}', '${password}')
  `;

  const result = await db.query(query);

  res.status(200).json({
    message: "User created",
    data: result
  });
});
