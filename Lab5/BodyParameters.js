export default function BodyParameters(app) {
  app.post("/lab5/body", (req, res) => {
    const { a, b } = req.body;

    const A = parseFloat(a);
    const B = parseFloat(b);

    const result = {
      addition: A + B,
      subtraction: A - B,
      multiplication: A * B,
      division: B !== 0 ? A / B : "Infinity"
    };

    res.json(result);
  });
}
