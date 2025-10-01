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
                sh "cp -r project/client/dist/* /static-output/takeavote-client/"
            }
        }
        stage('Deliver Server & DB') {
            steps {
                echo 'Docker Composing server, db and pgadmin...'
                sh "docker compose -f project/compose.prod.yml down"
                sh "docker image rm project-backend || true"
                sh "docker compose -f project/compose.prod.yml up -d --build"
            }
        }
    }
}
