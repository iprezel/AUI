FROM eclipse-temurin:21-jre

ENV SERVER_PORT=8080

ENV FOOD_SERVICE_URL=http://localhost:8082

EXPOSE 8080

COPY target/company-service-0.0.1-SNAPSHOT.jar /opt/company-service/company-service.jar

CMD ["java", "-jar", "/opt/company-service/company-service.jar"]