function fetchTodos() {
  return new Promise((resolve, reject) => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then(response => {
        if (!response.ok) {
          reject(new Error(`HTTP error! Status: ${response.status}`));
        }
        return response.json();
      })
      .then(data => resolve(data)) 
      .catch(error => reject(error)); 
  });
}
fetchTodos()
  .then(data => {
    console.log("Fetched todos:", data.slice(0, 5)); 
  })
  .catch(error => {
    console.error("Error fetching todos:", error.message);
  });
