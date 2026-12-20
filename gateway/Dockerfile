FROM eclipse-temurin:21-jre

ENV SERVER_PORT=8080

ENV COMPANY_SERVICE_URL=http://localhost:8081
ENV FOOD_SERVICE_URL=http://localhost:8082

EXPOSE 8080

COPY target/gateway-0.0.1-SNAPSHOT.jar /opt/gateway/gateway.jar

CMD ["java", "-jar", "/opt/gateway/gateway.jar"]