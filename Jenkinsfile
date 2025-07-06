pipeline {
    agent { 
        node {
            label 'docker-agent-takeavote'
            }
      }
    stages {
        stage('Install Dependencies') {
            steps {
                echo "Installing dependencies..."
                sh '''
                cd ./project/client
                npm install
                '''
            }
        }
        stage('Build') {
            steps {
                echo "Building..."
                sh '''
                cd ./project/client
                npm run build
                ls
                '''
            }
        }
        stage('Test') {
            steps {
                echo "Testing..."
                sh '''
                echo "doing test stuff.."
                '''
            }
        }
        stage('Deliver') {
            steps {
                echo 'Deliver....'
                sh '''
                echo "doing delivery stuff.."
                '''
            }
        }
    }
}