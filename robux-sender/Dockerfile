FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY src ./src
COPY public ./public
# ฟังทุก interface ภายใน container — อย่าเปิดพอร์ตนี้ออกอินเทอร์เน็ต ให้ Alaskan API เรียกผ่านเครือข่ายภายในเท่านั้น
ENV HOST=0.0.0.0 PORT=3000 DB_PATH=/data/orders.db
VOLUME /data
EXPOSE 3000
CMD ["node", "src/index.js"]
