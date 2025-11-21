FROM mcr.microsoft.com/mssql/server:2022-latest

ENV MSSQL_ENABLE_HADR=0

USER root
RUN mkdir -p /usr/config/scripts
COPY scripts/01_schema.sql /usr/config/scripts/01_schema.sql
COPY scripts/02_seed.sql /usr/config/scripts/02_seed.sql
COPY scripts/entrypoint.sh /usr/config/entrypoint.sh
COPY scripts/init-db.sh /usr/config/init-db.sh
RUN chmod +x /usr/config/entrypoint.sh /usr/config/init-db.sh
USER mssql

ENTRYPOINT ["/usr/config/entrypoint.sh"]
