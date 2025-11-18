cd /code

# Migrate
sh -c '. .env.prod.rc && yarn migration:run:prod'
exit_code=$?    
echo 'code '$exit_code
if [ $exit_code == 1 ]
then 
    echo 'migration failed'
    exit 1
fi

echo 'migration user-ms run ok'

# Start the app
sh -c '. .env.prod.rc && yarn start:prod'