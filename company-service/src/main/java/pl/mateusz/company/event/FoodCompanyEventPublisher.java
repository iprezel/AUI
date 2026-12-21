package pl.mateusz.company.event;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.client.loadbalancer.LoadBalancerClient;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.net.URI;
import java.util.UUID;

@Component
public class FoodCompanyEventPublisher {
    private final LoadBalancerClient loadBalancerClient;

    public FoodCompanyEventPublisher(LoadBalancerClient loadBalancerClient) {
        this.loadBalancerClient = loadBalancerClient;
    }

    public void companyCreated(UUID id) {
        URI uri = loadBalancerClient.choose("food-service").getUri();
        RestClient restClient = RestClient.create(uri);
        restClient.put()
                .uri("/api/companies/{id}", id)
                .retrieve()
                .toBodilessEntity();
    }

    public void companyDeleted(UUID id) {
        URI uri = loadBalancerClient.choose("food-service").getUri();
        RestClient restClient = RestClient.create(uri);
        restClient.delete()
                .uri("/api/companies/{id}", id)
                .retrieve()
                .toBodilessEntity();
    }
}
