function multipleUrls(urls) {
    const fetchPromises = urls.map(url =>fetch(url).then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status} at URL: ${url}`);
        }
        return response.json();
    })
    );
    return Promise.all(fetchPromises);
}
multipleUrls(urlsArray)
.then(results =>{
    console.log(results)})
.catch(error => {
    console.error(error.message);
});