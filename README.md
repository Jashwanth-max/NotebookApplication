# NotebookApplication

Starter structure for a Java/JSP notebook application.

## Project layout

- `src/com/notebook/` — Java servlet, DAO, model, and utility packages
- `WebContent/` — JSP page and static web assets
- `WebContent/WEB-INF/web.xml` — web application descriptor
- `WebContent/WEB-INF/lib/` — place web application JAR dependencies here

The MySQL Connector/J JAR is not included. Add the driver JAR to
`WebContent/WEB-INF/lib/` before configuring database access.
