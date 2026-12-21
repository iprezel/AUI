FROM eclipse-temurin:21-jre

ENV SERVER_PORT=8080

EXPOSE 8080

COPY target/gateway-0.0.1-SNAPSHOT.jar /opt/gateway/gateway.jar

CMD ["java", "-jar", "/opt/gateway/gateway.jar"]