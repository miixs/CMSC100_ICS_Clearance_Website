import needle from 'needle';

const testAddRequest = async () => {
  const url = 'http://localhost:3001/create-request';
  const requestBody = {
    name: "Aljon",
    stdNum: "2021-0000",
    email: "aljon@gmail.com",
    githubLink: "https://github.com/aljon",
    advApproved: false,
    cloApproved: false,
    remark: ""
  };

  try {
    const response = await needle('post', url, requestBody);
    console.log(response.body);
  } catch (error) {
    console.error(error);
  }
};

const testEditRequest = async () => {
  const url = 'http://localhost:3001/update-request';
  const requestBody = {
    stdNum: "2021-0010",
    advApproved: true,
    cloApproved: true
  };

  try {
    const response = await needle('post', url, requestBody);
    console.log(response.body);
  } catch (error) {
    console.error(error);
  }
};

// Testing addRequest
// testAddRequest();

// Testing editRequest
// testEditRequest();
