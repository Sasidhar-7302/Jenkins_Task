pipeline {
    agent any

    environment {
        // Variables for Docker Image. You must update 'YOUR_DOCKERHUB_USERNAME'
        DOCKER_IMAGE = "sasidharyepuri/jenkins-cicd-demo"
        DOCKER_TAG = "${BUILD_NUMBER}"
        CONTAINER_PORT = "3000"
        HOST_PORT = "80"
    }

    stages {
        stage('Checkout') {
            steps {
                // Checkout code from the configured SCM (GitHub)
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Installing Node.js dependencies...'
                // If your Jenkins agent doesn't have node/npm, you would need to use a NodeJS tool or a Docker agent here.
                // Assuming npm is installed on the Jenkins agent VM for simplicity.
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Running unit tests...'
                sh 'npm test'
            }
        }

        stage('Package') {
            steps {
                echo 'Packaging application artifact...'
                // Archive the application files as an artifact
                archiveArtifacts artifacts: '**/*', excludes: 'node_modules/**/*'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker Image...'
                script {
                    // Requires the Docker Pipeline plugin installed in Jenkins
                    dockerImage = docker.build("${DOCKER_IMAGE}:${DOCKER_TAG}")
                }
            }
        }

        stage('Docker Push') {
            // Bonus Requirement
            steps {
                echo 'Pushing Docker Image to Docker Hub...'
                script {
                    // Ensure you have added your Docker Hub credentials in Jenkins with ID 'dockerhub-creds'
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-creds') {
                        dockerImage.push()
                        // Optionally push 'latest' tag as well
                        dockerImage.push("latest")
                    }
                }
            }
        }

        stage('Approval') {
            // Bonus Requirement
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    input message: 'Approve deployment to Production VM?', ok: 'Deploy'
                }
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying Docker Container to VM...'
                // We deploy directly on the Jenkins agent assuming it's the target VM.
                sh """
                    # Stop and remove existing container if it exists
                    docker rm -f webapp || true
                    
                    # Run the new container
                    docker run -d -p ${HOST_PORT}:${CONTAINER_PORT} --name webapp ${DOCKER_IMAGE}:${DOCKER_TAG}
                """
            }
        }
    }
}
