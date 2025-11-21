#!/bin/bash
/opt/mssql/bin/sqlservr & pid=$!
/usr/config/init-db.sh
wait $pid
