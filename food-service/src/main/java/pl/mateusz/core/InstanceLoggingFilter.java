package pl.mateusz.core;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Slf4j
@Component
public class InstanceLoggingFilter extends OncePerRequestFilter {

    @Value("${eureka.instance.instance-id}")
    private String instanceId;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        log.info("[instancja {}] {} {}", instanceId, request.getMethod(), request.getRequestURI());
        response.setHeader("X-Instance", instanceId);
        chain.doFilter(request, response);
    }
}