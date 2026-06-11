# APOD-webpage

A webpage that utilises NASA's APOD api(Astronomy Picture Of the Day).

![A depiction of how the page looks](./media/page-preview.png)

## Getting Started

### Installation

1. Paste this line into your terminal:

```shell
git  clone  https://github.com/Pampu-Rares/apod-webpage.git
```

2. API Key
- NASA provides a API test key that allows around 10 requests per hour. That being said, it is preferable that you generate a personal key, which has a rate limit of 4000.
- You can generate a key from [here](https://api.nasa.gov/#signUp)

3. After generating a key, open the `script.js` file.
- Inside this field located near the top:
```js
    const DEMO_KEY = '' || 'DEMO_KEY'; // add API key
```
Insert the key into the empty field(''). If a key is not provided, the test key will be used.

4. You can now host your project locally.

## License

Distributed under the MIT License. See `LICENSE` for more information

## Contact
Pampu Rares - [rarespampu@gmail.com](mailto:rarespampu@gmail.com)