FROM gitlab-registry.XXXXX.ru/domo/infra/docker-registry/node:22.12-ssh-alpine AS temporary-builder
WORKDIR /code

COPY . /code/

RUN mkdir -p /root/.ssh && \
    cp /code/id_rsa /root/.ssh/. && \
    chmod 600 /root/.ssh/id_rsa && \
    ssh-keyscan -H gitlab.XXXXX.ru > /root/.ssh/known_hosts

RUN yarn install && \
    yarn build

FROM gitlab-registry.XXXXX.ru/domo/infra/docker-registry/node:22.12-ssh-alpine
WORKDIR /code

RUN apk add --no-cache fontconfig  libc6-compat

COPY --from=temporary-builder /code /code

EXPOSE 8000

CMD ["sh", "/code/docker/start.sh"]
