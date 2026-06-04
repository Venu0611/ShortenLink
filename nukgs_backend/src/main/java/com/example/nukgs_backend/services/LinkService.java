package com.example.nukgs_backend.services;

import com.example.nukgs_backend.model.Link;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class LinkService {

    // Thread-safe in-memory stores
    private final Map<Long, Link> storage = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);
    
    private static final String BASE_DOMAIN = "http://localhost:8080/api/links/redirect/";

    public List<Link> getAllLinks() {
        return new ArrayList<>(storage.values());
    }

    public Link getLinkById(Long id) {
        Link link = storage.get(id);
        if (link == null) {
            throw new RuntimeException("Link not found with ID: " + id);
        }
        return link;
    }

    public Link createShortUrl(String originalUrl) {
        Long nextId = idGenerator.getAndIncrement();
        String shortCode = UUID.randomUUID().toString().substring(0, 6);
        String shortUrl = BASE_DOMAIN + shortCode;

        Link newLink = new Link(nextId, originalUrl, shortUrl);
        storage.put(nextId, newLink);
        return newLink;
    }

    public Link updateOriginalUrl(Long id, String newOriginalUrl) {
        Link link = getLinkById(id);
        link.setOriginalUrl(newOriginalUrl);
        storage.put(id, link); // Update in map
        return link;
    }

    public void deleteLink(Long id) {
        if (!storage.containsKey(id)) {
            throw new RuntimeException("Link not found with ID: " + id);
        }
        storage.remove(id);
    }

    public String handleRedirection(String shortCode) {
        String fullShortUrl = BASE_DOMAIN + shortCode;
        
        // Lookup link by shortUrl string matching
        Link link = storage.values().stream()
                .filter(l -> l.getShortUrl().equals(fullShortUrl))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Short URL fallback match failed"));

        // Increment visitor counter safely
        link.setClickCount(link.getClickCount() + 1);
        return link.getOriginalUrl();
    }
}