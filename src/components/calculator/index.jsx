import { TextField, Button, Container, Box, Typography } from '@mui/material';
import { useState } from 'react';

function Calculator() {
  const [data, setData] = useState({ number_1: null, number_2: null });
  const [result, setResult] = useState(null);
  const { number_1, number_2 } = data;
  return (
    <div style={{ width: '50%', margin: '0 auto' }}>
      <Container maxWidth={false} disableGutters>
        <Box
          component="section"
          sx={{
            p: 2,
            mx: 0,
          }}>
          <Typography
            variant="h3"
            component="h1"
            gutterBottom="10px"
            sx={{
              color: 'inherit',
            }}>
            Калькулятор
          </Typography>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <TextField
              fullWidth={true}
              id="outlined-basic"
              label="Число 1"
              margin="normal"
              variant="outlined"
              placeholder="Enter a number"
              value={number_1}
              type="text"
              onChange={(event) => {
                setData((prev) => ({ ...prev, number_1: event.target.value }));
              }}
            />
            <TextField
              fullWidth={true}
              id="outlined-basic"
              label="Число 2"
              type="text"
              margin="normal"
              variant="outlined"
              placeholder="Enter a number"
              value={number_2}
              onChange={(event) => {
                setData((prev) => ({ ...prev, number_2: event.target.value }));
              }}
            />
            <Button
              variant="contained"
              onClick={() => setResult(Number(number_1) + Number(number_2))}>
              Сложение
            </Button>
            <Button
              variant="contained"
              onClick={() => setResult(Number(number_1) - Number(number_2))}>
              Вычитание
            </Button>
            <Button
              variant="contained"
              fullWidth={true}
              onClick={() => setResult(Number(number_1) * Number(number_2))}>
              Умножение
            </Button>
            <Button
              variant="contained"
              fullWidth={true}
              onClick={() => setResult(Number(number_1) / Number(number_2))}>
              Деление
            </Button>
          </div>
          <h1>Результат: {result}</h1>
        </Box>
      </Container>
    </div>
  );
}
export default Calculator;

// - `label`: текст метки.
// - `variant`: стиль поля ввода.
// - `margin`: отступы.
// - `fullWidth`: растягивание на всю ширину контейнера.
// - `value`: текущее значение поля ввода.
// - `onChange`: функция-обработчик для изменения значения.
// - `type`: тип вводимых данных.
