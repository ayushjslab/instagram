import {Conversation} from "../models/conversation.model.js"
import { Message } from "../models/message.model.js";
import { getReciverSocketId, io } from "../socket/socket.js";

// for chating
export const sendMessage = async (req, res) => {
    try {
        const senderId = req.id;
        const reciverId = req.params.id;
        const {textMessage: message} = req.body;
        console.log(message)
        
        let conversation = await Conversation.findOne({
            participants: {$all:[senderId, reciverId]}
        })
        // establish the converstaion if not started yet
        if(!conversation){
            conversation = await Conversation.create({
                participants: [senderId, reciverId]
            })
        };
        const newMessage = await Message.create({
            senderId,
            reciverId,
            message
        })
        if(newMessage) conversation.messages.push(newMessage._id);
        
        // await conversation.save();
        // await newMessage.save();

        await Promise.all([conversation.save(), newMessage.save()])

        // implement sosket io for real time data trnsfer

        const reciverSocketId = getReciverSocketId(reciverId);

        if(reciverSocketId) {
            io.to(reciverSocketId).emit('newMessage', newMessage);
        }

        return res.status(201).json({
            success: true,
            newMessage
        })
    } catch (error) {
        console.log(error)
    }
}

export const getMessage = async (req, res) => {
    try {
        const senderId = req.id;
        const reciverId = req.params.id;
        const conversation = await Conversation.findOne({
            participants:{$all: [senderId, reciverId]}
        }).populate('messages')
        if(!conversation) return res.status(200).json({success:true, message: []});

        return res.status(200).json({success: true, messages: conversation?.messages});
    } catch (error) {
        console.log(error)
    }
}