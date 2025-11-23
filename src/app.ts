import e from 'express';
import compression from 'compression';


const app = e();

app.use(e.json());
app.use(compression())
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
