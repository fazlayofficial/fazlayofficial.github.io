---
layout: page
title: Posts
nav: true
nav_order: 2
permalink: /posts/
description: Research notes and project write-ups on TinyML, Edge AI, federated learning, and intelligent healthcare systems.
---

<div class="news">
  <div class="table-responsive">
    <table class="table table-sm table-borderless">
      {% for post in site.posts %}
        <tr>
          <th scope="row" style="width: 20%">{{ post.date | date: '%b %d, %Y' }}</th>
          <td>
            <a class="news-title" href="{{ post.url | relative_url }}">{{ post.title }}</a>
            {% if post.description %}
              <br>
              <span>{{ post.description }}</span>
            {% endif %}
          </td>
        </tr>
      {% endfor %}
    </table>
  </div>
</div>
