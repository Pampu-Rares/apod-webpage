# APOD-webpage

A webpage that utilises NASA's APOD api(Astronomy Picture Of the Day).

![A depiction of how the page looks](./media/page-preview.png)

You can try this webpage for yourself [here](https://pampu-rares.github.io/apod-webpage/).

## Getting Started

### Installation

1. Paste this line into your terminal:

```shell
git  clone  https://github.com/Pampu-Rares/apod-webpage.git
```

2. You can now host the project locally.

### Utilisation

- API Key

NASA provides a API test key that allows around 10 requests per hour. That being said, it is preferable that you generate a personal key, which has a rate limit of 1000 requests per hour (I think).
You can generate a key from [here](https://api.nasa.gov/#signUp).

When you open the website for the first time, a dialog will open which lets you insert an API key into the field. If a key is not provided, the default test key ('DEMO_KEY') will be used.

## Known Issues
NASA\'s APOD API is known to be very slow. It may throw Service Unavailable errors to fetch requests, so be prepared for that.

## License

Distributed under the MIT License. See `LICENSE` for more information

## Contact
Pampu Rares - [rarespampu@gmail.com](mailto:rarespampu@gmail.com)