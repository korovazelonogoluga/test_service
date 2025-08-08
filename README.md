### Key Features

* Zero Downtime: The CronJob above updates the secret, but pods will only see the new value upon restart. For true zero downtime, you would need a more advanced mechanism, such as an operator or a custom controller, to gracefully restart pods (e.g., using kubectl rollout restart deployment full-stack-app) after the secret is updated.

* MongoDB in Kubernetes: For a production environment, you would use a StatefulSet for MongoDB, not a simple Deployment, to ensure data persistence and stability.

* Ingress Controller: Remember that for the Ingress resource to work, you need an Ingress Controller (like NGINX or Traefik) installed on your Kubernetes cluster.

* Image Building: Before deploying to Kubernetes, you need to build and push your Docker image to a registry like Docker Hub: docker build -t your-docker-hub-username/full-stack-app:latest . and docker push your-docker-hub-username/full-stack-app:latest.
