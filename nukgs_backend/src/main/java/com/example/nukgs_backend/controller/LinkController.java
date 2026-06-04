package com.example.nukgs_backend.controller;

import com.example.nukgs_backend.model.Link;
import com.example.nukgs_backend.services.LinkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.view.RedirectView;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/links")
// FIX: Added allowedHeaders="*" and explicit HTTP methods to satisfy the browser's preflight check
@CrossOrigin(
    origins = "http://localhost:3000", 
    allowedHeaders = "*", 
    methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS}
)
public class LinkController {

    @Autowired
    private LinkService linkService;

    // GET: fetchHistory()
    @GetMapping
    public ResponseEntity<List<Link>> getAllLinks() {
        return ResponseEntity.ok(linkService.getAllLinks());
    }

    // GET: getShortUrlById(id)
    @GetMapping("/{id}")
    public ResponseEntity<Link> getLinkById(@PathVariable Long id) {
        return ResponseEntity.ok(linkService.getLinkById(id));
    }

    // POST: createShortUrl(originalUrl)
    @PostMapping
    public ResponseEntity<Link> createShortUrl(@RequestBody Map<String, String> request) {
        String originalUrl = request.get("originalUrl");
        if (originalUrl == null || originalUrl.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        Link createdLink = linkService.createShortUrl(originalUrl);
        return new ResponseEntity<>(createdLink, HttpStatus.CREATED);
    }

    // PUT: updateShortUrl(id, updates)
    @PutMapping("/{id}")
    public ResponseEntity<Link> updateShortUrl(@PathVariable Long id, @RequestBody Map<String, String> request) {
        String newUrl = request.get("originalUrl");
        Link updatedLink = linkService.updateOriginalUrl(id, newUrl);
        return ResponseEntity.ok(updatedLink);
    }

    // DELETE: deleteShortUrl(id)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShortUrl(@PathVariable Long id) {
        linkService.deleteLink(id);
        return ResponseEntity.noContent().build(); // Yields Status 204
    }

    // GET: Redirect routing out of context
    @GetMapping("/redirect/{shortCode}")
    public RedirectView redirectUrl(@PathVariable String shortCode) {
        String targetUrl = linkService.handleRedirection(shortCode);
        
        if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
            targetUrl = "http://" + targetUrl;
        }
        return new RedirectView(targetUrl);
    }
}