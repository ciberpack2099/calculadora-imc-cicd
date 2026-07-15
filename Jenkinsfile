// Alternativa de canalización con Jenkins (Declarative Pipeline).
// Requiere un agente con Node.js 20+ disponible, o usar el bloque `docker`.
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Instalar dependencias') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Validar sintaxis') {
            steps {
                sh 'npm run check'
            }
        }

        stage('Pruebas automatizadas') {
            steps {
                sh 'npm test'
            }
        }

        stage('Construir artefacto') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Publicar artefacto') {
            steps {
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }

        stage('Desplegar (solo main)') {
            when {
                branch 'main'
            }
            steps {
                // Ejemplo: copiar dist/ a un servidor propio, a un bucket S3,
                // a un contenedor, o publicar en GitHub Pages con un token.
                echo 'Aquí se colocaría el paso real de despliegue (scp, rsync, aws s3 sync, etc.)'
            }
        }
    }

    post {
        success {
            echo 'Pipeline verde: todas las etapas finalizaron correctamente.'
        }
        failure {
            echo 'Pipeline rojo: revisar el log de la etapa que falló.'
        }
    }
}
