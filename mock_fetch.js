// mock_fetch.js

function fakeFetch(data, delay) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(`Fetched: ${data}`);
    }, delay);
  });
}

async function run() {
  console.log("Starting...");

  const result1 = fakeFetch("User data", 500);
  const result2 = fakeFetch("Posts data", 700);

  // Run both together
  const results = await Promise.all([result1, result2]);

  console.log("Results:");
  console.log(results[0]);
  console.log(results[1]);

  console.log("Done!");
}

run();
