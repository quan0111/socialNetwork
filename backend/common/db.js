const { default: mongoose } = require('mongoose');

const connection = async () => {
  try{
    await mongoose.connect('mongodb://localhost:27017/Quan', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Kết nối MongoDB thành công');
  } catch (error) {
    console.error('Kết nối MongoDB thất bại:', error);
  }
};

connection.connect((err) => {
  if (err) {
    console.error('Kết nối thất bại: ' + err.stack);
    return;
  }
  console.log('Kết nối thành công với ID: ' + connection.threadId);
});

module.exports = connection;
