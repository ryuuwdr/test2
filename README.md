## Description

A test for a Nest Developer opening.

## Instructions

1. Create a Nest.js project.
2. Use mail-parser to parse the content of an email with attachments. A JSON file should be attached.
3. Create a controller with an endpoint that receives the URL or path of an email file as a parameter.
4. The response should be the JSON attached in the email in any of the following cases:
as a file attachment, inside the body of the email as a link, or inside the body of the
email as a link that leads to a webpage where there is a link that leads to the actual
JSON.


## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

```

## API Reference

#### Get attachment of an email file

```http
  POST /api/files/parse-email/get-attachment
```

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| `file` | `Email as attachment` | EML file |


## Containerize application in local environment

### Prerequisites
Docker installed and running in local machine.

### Getting Started
#### 1. Clone the repository

```bash
$ git clone https://ryuuwdr@bitbucket.org/ryuuwdr/test2.git
$ cd test2

```

#### 2. Build the Docker image

```bash
$ docker build -t test2 .

```

#### 3. Run the application in a container

```bash
$ docker run -p 3000:3000 --name test2-container test2

```

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
