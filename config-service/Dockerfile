FROM eclipse-temurin:21-jre

EXPOSE 8888

COPY target/config-service-0.0.1-SNAPSHOT.jar /opt/config-service/config-service.jar

CMD ["java", "-jar", "/opt/config-service/config-service.jar"]