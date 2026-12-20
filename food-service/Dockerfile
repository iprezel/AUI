FROM eclipse-temurin:21-jre

ENV SERVER_PORT=8080

EXPOSE 8080

COPY target/food-service-0.0.1-SNAPSHOT.jar /opt/food-service/food-service.jar

CMD ["java", "-jar", "/opt/food-service/food-service.jar"]