pipeline {
  agent any
  triggers { pollSCM('H/2 * * * *') }
  environment {
    IMAGE = 'rayy10/react-app'
    DOCKERHUB = credentials('rayyan-dockerhub')
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Test') {
      agent { docker { image 'node:22-alpine'; args '-e npm_config_cache=/tmp/.npm'; reuseNode true } }
      steps {
        sh 'npm ci'
        sh 'npm run test:ci'
      }
      post { always { junit 'test-results/junit.xml' } }
    }
    stage('Build') {
      steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .' }
    }
    stage('Push') {
      steps {
        sh 'echo $DOCKERHUB_PSW | docker login -u $DOCKERHUB_USR --password-stdin'
        sh 'docker push $IMAGE:$BUILD_NUMBER'
        sh 'docker push $IMAGE:latest'
      }
    }
    stage('Deploy') {
      steps {
        sh 'docker rm -f rayyan-app || true'
        sh 'docker run -d --name rayyan-app -p 8095:80 $IMAGE:latest'
      }
    }
  }
}
