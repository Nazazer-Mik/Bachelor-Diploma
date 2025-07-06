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
                nodejs(nodeJSInstallationName: 'Default-NodeJS', configId: '312ea7dd-228d-409e-bb73-96a484c7256d') {
                    sh '''
                    cd ./project/client
                    npm install
                    '''
                }
            }
        }
        stage('Build') {
            steps {
                echo "Building..."
                nodejs(nodeJSInstallationName: 'Default-NodeJS', configId: '312ea7dd-228d-409e-bb73-96a484c7256d') {
                    sh '''
                    cd ./project/client
                    npm run build
                    ls
                    '''
                }
            }
        }
        stage('Test') {
            steps {
                echo "Testing... (No tests yet)"
            }
        }
        stage('Deliver Client') {
            steps {
                echo "Moving static client files to the local folder..."
                sh "rm -rf /static-output/takeavote-client/*"
                sh "pwd"
                sh "ls"
                sh "ls /project"
                sh "ls /project/client"
                sh "ls /project/client/dist"
                sh "cp -r /project/client/dist/* /static-output/takeavote-client/"
            }
        }
        stage('Deliver') {
            steps {
                echo 'Deliver... (No Deliver yet)'
            }
        }
    }
}